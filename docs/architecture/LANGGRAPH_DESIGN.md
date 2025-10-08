# LangGraph Workflow Design

## Overview
This document outlines the LangGraph implementation for the customer support bot, based on the specialized workflow pattern from the LangChain tutorial. The system uses a multi-agent approach with domain-specific assistants coordinated by a primary routing assistant.

## Core Architecture

### Multi-Agent System Design
```
                        ┌─────────────────────────────────┐
                        │        Primary Assistant         │
                        │    (Intent Detection & Routing)  │
                        │                                 │
                        │  Tools:                         │
                        │  • search_flights               │
                        │  • lookup_policy                │
                        │  • tavily_search                │
                        └─────────────┬───────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
          ┌─────────▼─────────┐  ┌───▼───┐  ┌─────────▼─────────┐
          │  Flight Assistant │  │ Hotel │  │ Car Rental        │
          │                   │  │ Asst. │  │ Assistant         │
          │ Tools:            │  │       │  │                   │
          │ • search_flights  │  │ Tools:│  │ Tools:            │
          │ • update_ticket   │  │ • ... │  │ • search_rentals  │
          │ • cancel_ticket   │  │       │  │ • book_rental     │
          └───────────────────┘  └───────┘  └───────────────────┘
                    │                              │
          ┌─────────▼─────────┐        ┌─────────▼─────────┐
          │ Excursion         │        │ Additional        │
          │ Assistant         │        │ Specialists       │
          │                   │        │                   │
          │ Tools:            │        │ (Future)          │
          │ • search_trips    │        │                   │
          │ • book_excursion  │        │                   │
          └───────────────────┘        └───────────────────┘
```

## State Management

### Graph State Schema
```python
from typing import Annotated, List, Optional, Literal
from typing_extensions import TypedDict
from langgraph.graph.message import AnyMessage, add_messages

def update_dialog_stack(left: list[str], right: Optional[str]) -> list[str]:
    """Manage the dialog state stack for assistant transitions."""
    if right is None:
        return left
    if right == "pop":
        return left[:-1]
    return left + [right]

class GraphState(TypedDict):
    # Message history for conversation context
    messages: Annotated[List[AnyMessage], add_messages]
    
    # User context and authentication
    user_info: str  # JSON string with user details
    passenger_id: str
    
    # Dialog flow management
    dialog_state: Annotated[
        List[Literal[
            "primary_assistant",
            "flight_assistant", 
            "hotel_assistant",
            "car_rental_assistant",
            "excursion_assistant"
        ]],
        update_dialog_stack
    ]
    
    # Current booking context
    current_booking: Optional[dict]
    booking_session_id: Optional[str]
    
    # Error handling and retries
    error_count: int
    last_error: Optional[str]
    
    # Performance tracking
    tool_call_count: int
    session_start_time: str
```

### State Transitions
1. **Entry State**: User authentication and context loading
2. **Primary Assistant**: Intent detection and routing
3. **Specialist Assistant**: Domain-specific operations
4. **Confirmation State**: User approval for sensitive operations
5. **Execution State**: Tool execution and result processing
6. **Exit State**: Session cleanup and result summary

## Assistant Implementations

### 1. Primary Assistant (Router)
**Role**: Intent detection, general Q&A, and delegation to specialists

```python
class PrimaryAssistant:
    def __init__(self):
        self.llm = ChatAnthropic(model="claude-3-sonnet-20240229")
        self.tools = [
            search_flights,
            lookup_policy, 
            tavily_search,
            # Routing tools
            ToFlightAssistant,
            ToHotelAssistant,
            ToCarRentalAssistant,
            ToExcursionAssistant
        ]
        
    def create_prompt(self):
        return ChatPromptTemplate.from_messages([
            ("system", """
            You are a helpful customer support assistant for Swiss Airlines.
            Your primary role is to:
            1. Answer general questions about flights and policies
            2. Delegate specific booking tasks to specialized assistants
            3. Provide information and guidance to customers
            
            When a customer wants to:
            - Update/cancel flights -> Use ToFlightAssistant
            - Book hotels -> Use ToHotelAssistant  
            - Rent cars -> Use ToCarRentalAssistant
            - Plan activities -> Use ToExcursionAssistant
            
            Current user: {user_info}
            Current time: {time}
            """),
            ("placeholder", "{messages}")
        ])
```

### 2. Flight Assistant
**Role**: Flight booking, updates, and cancellations

```python
class FlightAssistant:
    def __init__(self):
        self.safe_tools = [search_flights]
        self.sensitive_tools = [
            update_ticket_to_new_flight,
            cancel_ticket
        ]
        self.escalation_tool = CompleteOrEscalate
        
    def create_prompt(self):
        return ChatPromptTemplate.from_messages([
            ("system", """
            You are a specialized flight booking assistant.
            Your responsibilities:
            1. Search for available flights
            2. Update existing bookings (with user confirmation)
            3. Cancel tickets (with user confirmation)
            4. Check flight policies and restrictions
            
            IMPORTANT: 
            - Always confirm booking changes with the user
            - Check policies before making changes
            - Escalate if you cannot complete the task
            
            Current user flight info: {user_info}
            """),
            ("placeholder", "{messages}")
        ])
```

### 3. Hotel Assistant  
**Role**: Hotel search and booking

```python
class HotelAssistant:
    def __init__(self):
        self.safe_tools = [search_hotels]
        self.sensitive_tools = [
            book_hotel,
            update_hotel, 
            cancel_hotel
        ]
        
    def create_prompt(self):
        return ChatPromptTemplate.from_messages([
            ("system", """
            You are a specialized hotel booking assistant.
            Your responsibilities:
            1. Search for available hotels based on location and dates
            2. Book hotel reservations
            3. Modify existing hotel bookings
            4. Cancel hotel reservations
            
            Always confirm:
            - Check-in and check-out dates
            - Location preferences
            - Price range and amenities
            - Booking modifications before execution
            """),
            ("placeholder", "{messages}")
        ])
```

### 4. Car Rental Assistant
**Role**: Car rental search and booking

### 5. Excursion Assistant  
**Role**: Activity and trip recommendations

## Tool Architecture

### Tool Categories

#### Safe Tools (No Confirmation Required)
- `search_flights`: Flight availability search
- `search_hotels`: Hotel availability search  
- `search_car_rentals`: Car rental search
- `search_trip_recommendations`: Activity search
- `lookup_policy`: Company policy retrieval
- `tavily_search`: General web search

#### Sensitive Tools (Require Confirmation)
- `update_ticket_to_new_flight`: Modify flight bookings
- `cancel_ticket`: Cancel flight reservations
- `book_hotel`: Create hotel reservations
- `book_car_rental`: Create car rental bookings
- `book_excursion`: Book activities/tours

#### Escalation Tools
- `CompleteOrEscalate`: Return to primary assistant

### Tool Implementation Pattern
```python
from langchain_core.tools import tool
from langchain_core.runnables import RunnableConfig

@tool
def search_flights(
    departure_airport: Optional[str] = None,
    arrival_airport: Optional[str] = None, 
    start_time: Optional[date] = None,
    end_time: Optional[date] = None,
    limit: int = 20
) -> List[dict]:
    """Search for available flights based on criteria."""
    # Implementation with database query
    pass

@tool  
def update_ticket_to_new_flight(
    ticket_no: str,
    new_flight_id: int,
    *,
    config: RunnableConfig
) -> str:
    """Update user's ticket to a new flight (sensitive operation)."""
    # Validate user ownership
    # Check policies 
    # Execute update
    pass
```

## Graph Flow Design

### Node Structure
```python
# Entry node - load user context
def fetch_user_info(state: GraphState) -> dict:
    """Load user flight information and context."""
    user_data = get_user_context(state.get("passenger_id"))
    return {"user_info": user_data}

# Primary assistant node
def primary_assistant_node(state: GraphState) -> dict:
    """Main routing and general assistance."""
    assistant = PrimaryAssistant()
    return assistant.process(state)

# Specialist assistant nodes
def flight_assistant_node(state: GraphState) -> dict:
    """Flight booking specialist."""
    assistant = FlightAssistant() 
    return assistant.process(state)

# Tool execution nodes
def safe_tools_node(state: GraphState) -> dict:
    """Execute read-only tools."""
    return execute_tools(state, safe_tools)

def sensitive_tools_node(state: GraphState) -> dict:
    """Execute sensitive tools (after confirmation)."""
    return execute_tools(state, sensitive_tools)
```

### Routing Logic
```python
def route_to_assistant(state: GraphState) -> str:
    """Route to appropriate assistant based on tool calls."""
    last_message = state["messages"][-1]
    
    if not last_message.tool_calls:
        return END
        
    tool_call = last_message.tool_calls[0]
    tool_name = tool_call["name"]
    
    # Route to specialist assistants
    if tool_name == "ToFlightAssistant":
        return "enter_flight_assistant"
    elif tool_name == "ToHotelAssistant": 
        return "enter_hotel_assistant"
    elif tool_name == "ToCarRentalAssistant":
        return "enter_car_rental_assistant"
    elif tool_name == "ToExcursionAssistant":
        return "enter_excursion_assistant"
    else:
        return "primary_tools"

def route_specialist_tools(state: GraphState, safe_tools: List) -> str:
    """Route specialist to appropriate tool node."""
    last_message = state["messages"][-1]
    
    if not last_message.tool_calls:
        return END
        
    tool_calls = last_message.tool_calls
    
    # Check for escalation
    if any(tc["name"] == "CompleteOrEscalate" for tc in tool_calls):
        return "leave_skill"
        
    # Route to safe or sensitive tools
    tool_names = [tc["name"] for tc in tool_calls]
    safe_tool_names = [t.name for t in safe_tools]
    
    if all(name in safe_tool_names for name in tool_names):
        return "safe_tools"
    else:
        return "sensitive_tools"
```

## Error Handling & Recovery

### Error Categories
1. **Tool Execution Errors**: Failed API calls, database errors
2. **Business Logic Errors**: Policy violations, booking conflicts  
3. **LLM Errors**: Invalid responses, token limits
4. **User Input Errors**: Invalid data, missing information

### Recovery Strategies
```python
def handle_tool_error(state: GraphState) -> dict:
    """Handle tool execution errors with graceful recovery."""
    error = state.get("error")
    tool_calls = state["messages"][-1].tool_calls
    
    # Increment error count
    error_count = state.get("error_count", 0) + 1
    
    # Create error message for LLM
    error_messages = [
        ToolMessage(
            content=f"Error: {repr(error)}. Please try a different approach or ask for help.",
            tool_call_id=tc["id"]
        ) for tc in tool_calls
    ]
    
    return {
        "messages": error_messages,
        "error_count": error_count,
        "last_error": str(error)
    }
```

## Interrupts & Human-in-the-Loop

### Confirmation Flow
```python
# Compile graph with interrupts before sensitive operations
graph = builder.compile(
    checkpointer=MemorySaver(),
    interrupt_before=[
        "flight_sensitive_tools",
        "hotel_sensitive_tools", 
        "car_rental_sensitive_tools",
        "excursion_sensitive_tools"
    ]
)

# Handle user confirmation in API layer
async def handle_confirmation(
    thread_id: str,
    user_approved: bool,
    user_feedback: Optional[str] = None
):
    """Process user confirmation for sensitive operations."""
    if user_approved:
        # Continue execution
        result = await graph.ainvoke(None, config={"thread_id": thread_id})
    else:
        # Inject feedback and retry
        feedback_message = ToolMessage(
            content=f"User declined: {user_feedback}. Please adjust approach.",
            tool_call_id=get_pending_tool_call_id(thread_id)
        )
        result = await graph.ainvoke(
            {"messages": [feedback_message]},
            config={"thread_id": thread_id}
        )
    return result
```

## Performance & Monitoring

### Metrics to Track
- Response time per assistant
- Tool execution success rates
- User satisfaction scores
- Error rates by category
- Token usage and costs

### Optimization Strategies  
- Tool result caching
- Parallel tool execution where safe
- Context compression for long conversations
- Model selection based on task complexity

This LangGraph design provides a robust, scalable foundation for the customer support bot with clear separation of concerns, proper error handling, and user control over sensitive operations.