# API Design

## Overview
This document outlines the REST API design for the customer support bot, defining endpoints, request/response formats, authentication, and integration patterns between the Next.js frontend and Python backend.

## API Architecture

### Base URL Structure
```
Development: http://localhost:8000/api/v1
Production:  https://api.customerbot.com/api/v1
```

### Authentication
- **JWT Bearer Tokens** for stateless authentication
- **Refresh Token** rotation for security
- **Passenger ID** validation for booking operations

### Response Format
```typescript
// Success Response
interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
  metadata?: {
    page?: number;
    limit?: number;
    total?: number;
    timestamp: string;
  };
}

// Error Response
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    trace_id: string;
  };
  timestamp: string;
}
```

## Authentication Endpoints

### POST /api/v1/auth/login
Authenticate user and return JWT tokens.

```typescript
// Request
interface LoginRequest {
  email: string;
  password: string;
}

// Response
interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: "bearer";
  expires_in: number;
  user: {
    passenger_id: string;
    email: string;
    first_name: string;
    last_name: string;
  };
}
```

### POST /api/v1/auth/refresh
Refresh access token using refresh token.

```typescript
// Request
interface RefreshRequest {
  refresh_token: string;
}

// Response
interface RefreshResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}
```

### POST /api/v1/auth/logout
Invalidate tokens and end session.

```typescript
// Request (Authorization header required)
// Response: 204 No Content
```

## Chat Endpoints

### POST /api/v1/chat/message
Send message to the bot and get response.

```typescript
// Request
interface ChatMessageRequest {
  message: string;
  session_id?: string;  // Optional, creates new session if not provided
  context?: {
    passenger_id?: string;
    current_page?: string;
    additional_info?: Record<string, any>;
  };
}

// Response
interface ChatMessageResponse {
  session_id: string;
  response: {
    content: string;
    type: "text" | "confirmation" | "options";
    metadata?: {
      tool_calls?: ToolCall[];
      suggestions?: string[];
      requires_confirmation?: boolean;
    };
  };
  conversation_state: "active" | "pending_confirmation" | "completed";
}

interface ToolCall {
  id: string;
  tool: string;
  args: Record<string, any>;
  description: string;
}
```

### POST /api/v1/chat/confirm
Confirm or deny tool execution.

```typescript
// Request
interface ConfirmationRequest {
  session_id: string;
  tool_call_id: string;
  approved: boolean;
  feedback?: string;
}

// Response
interface ConfirmationResponse {
  session_id: string;
  response: {
    content: string;
    type: "text" | "confirmation" | "options";
  };
  conversation_state: "active" | "pending_confirmation" | "completed";
}
```

### GET /api/v1/chat/sessions
Get user's chat session history.

```typescript
// Query Parameters
interface SessionsQuery {
  page?: number;
  limit?: number;
  status?: "active" | "completed";
}

// Response
interface ChatSession {
  session_id: string;
  started_at: string;
  ended_at?: string;
  message_count: number;
  last_activity: string;
  status: "active" | "completed";
  summary?: string;
}

type SessionsResponse = ChatSession[];
```

### GET /api/v1/chat/sessions/{session_id}/messages
Get messages from a specific chat session.

```typescript
// Response
interface ChatMessage {
  id: string;
  type: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

type MessagesResponse = ChatMessage[];
```

## User Management Endpoints

### GET /api/v1/users/profile
Get current user profile.

```typescript
// Response
interface UserProfile {
  passenger_id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_of_birth?: string;
  nationality?: string;
  frequent_flyer_number?: string;
  preferences: {
    language: string;
    currency: string;
    notifications: boolean;
  };
}
```

### PUT /api/v1/users/profile
Update user profile.

```typescript
// Request
interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  phone?: string;
  date_of_birth?: string;
  preferences?: {
    language?: string;
    currency?: string;
    notifications?: boolean;
  };
}

// Response: Updated UserProfile
```

## Booking Management Endpoints

### GET /api/v1/bookings
Get user's all bookings across all types.

```typescript
// Query Parameters
interface BookingsQuery {
  type?: "flight" | "hotel" | "car_rental" | "excursion";
  status?: "active" | "cancelled" | "completed";
  from_date?: string;
  to_date?: string;
  page?: number;
  limit?: number;
}

// Response
interface Booking {
  id: string;
  type: "flight" | "hotel" | "car_rental" | "excursion";
  reference: string;
  status: string;
  created_at: string;
  details: FlightBooking | HotelBooking | CarRentalBooking | ExcursionBooking;
}

type BookingsResponse = Booking[];
```

### GET /api/v1/bookings/{booking_id}
Get specific booking details.

```typescript
// Response based on booking type
interface FlightBooking {
  ticket_no: string;
  book_ref: string;
  passenger_name: string;
  flights: Array<{
    flight_no: string;
    departure_airport: string;
    arrival_airport: string;
    scheduled_departure: string;
    scheduled_arrival: string;
    seat_no?: string;
    fare_conditions: string;
  }>;
  total_amount: number;
}

interface HotelBooking {
  booking_reference: string;
  hotel_name: string;
  location: string;
  checkin_date: string;
  checkout_date: string;
  room_type: string;
  number_of_rooms: number;
  total_amount: number;
}

interface CarRentalBooking {
  booking_reference: string;
  company_name: string;
  vehicle_category: string;
  pickup_date: string;
  return_date: string;
  pickup_location: string;
  return_location: string;
  total_amount: number;
}

interface ExcursionBooking {
  booking_reference: string;
  activity_name: string;
  location: string;
  booking_date: string;
  booking_time?: string;
  participants: number;
  total_amount: number;
}
```

## Search Endpoints

### GET /api/v1/search/flights
Search for available flights.

```typescript
// Query Parameters
interface FlightSearchQuery {
  departure_airport?: string;
  arrival_airport?: string;
  departure_date?: string;
  return_date?: string;
  passengers?: number;
  cabin_class?: "economy" | "business" | "first";
}

// Response
interface FlightSearchResult {
  flight_id: number;
  flight_no: string;
  departure_airport: string;
  arrival_airport: string;
  scheduled_departure: string;
  scheduled_arrival: string;
  available_seats: number;
  price: number;
  duration_minutes: number;
}

type FlightSearchResponse = FlightSearchResult[];
```

### GET /api/v1/search/hotels
Search for available hotels.

```typescript
// Query Parameters
interface HotelSearchQuery {
  location: string;
  checkin_date: string;
  checkout_date: string;
  guests?: number;
  rooms?: number;
  price_tier?: string;
  star_rating?: number;
}

// Response
interface HotelSearchResult {
  id: number;
  name: string;
  location: string;
  price_tier: string;
  star_rating: number;
  amenities: string[];
  price_per_night: number;
  availability: boolean;
}

type HotelSearchResponse = HotelSearchResult[];
```

### GET /api/v1/search/car-rentals
Search for car rental options.

```typescript
// Query Parameters
interface CarRentalSearchQuery {
  location: string;
  pickup_date: string;
  return_date: string;
  price_tier?: string;
  vehicle_category?: string;
}

// Response
interface CarRentalSearchResult {
  id: number;
  company_name: string;
  location: string;
  vehicle_category: string;
  price_tier: string;
  daily_rate: number;
  total_cost: number;
  features: string[];
}

type CarRentalSearchResponse = CarRentalSearchResult[];
```

### GET /api/v1/search/excursions
Search for trip recommendations and activities.

```typescript
// Query Parameters
interface ExcursionSearchQuery {
  location: string;
  date?: string;
  category?: string;
  keywords?: string;
  min_price?: number;
  max_price?: number;
}

// Response
interface ExcursionSearchResult {
  id: number;
  name: string;
  location: string;
  category: string;
  description: string;
  duration_hours: number;
  price_per_person: number;
  available_dates: string[];
  rating?: number;
}

type ExcursionSearchResponse = ExcursionSearchResult[];
```

## Administrative Endpoints

### GET /api/v1/policies
Get company policies for lookup.

```typescript
// Query Parameters
interface PoliciesQuery {
  category?: string;
  keywords?: string;
}

// Response
interface Policy {
  id: number;
  title: string;
  category: string;
  content: string;
  effective_date: string;
}

type PoliciesResponse = Policy[];
```

### GET /api/v1/health
Health check endpoint.

```typescript
// Response
interface HealthCheck {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  version: string;
  checks: {
    database: "ok" | "error";
    llm_service: "ok" | "error";
    external_apis: "ok" | "error";
  };
}
```

## Error Handling

### HTTP Status Codes
- `200 OK` - Successful requests
- `201 Created` - Resource created successfully
- `204 No Content` - Successful request with no response body
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Access denied
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict (e.g., booking already exists)
- `422 Unprocessable Entity` - Validation errors
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error
- `503 Service Unavailable` - Service temporarily unavailable

### Error Response Format
```typescript
interface ApiError {
  success: false;
  error: {
    code: string;           // Machine-readable error code
    message: string;        // Human-readable error message
    field?: string;         // Field name for validation errors
    details?: {             // Additional error context
      validation_errors?: Array<{
        field: string;
        message: string;
      }>;
      suggestion?: string;
    };
    trace_id: string;       // For debugging and support
  };
  timestamp: string;
}

// Example Error Responses
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "validation_errors": [
        {
          "field": "email",
          "message": "Invalid email format"
        }
      ]
    },
    "trace_id": "abc123def456"
  },
  "timestamp": "2024-10-08T10:30:00Z"
}

{
  "success": false,
  "error": {
    "code": "BOOKING_CONFLICT",
    "message": "Flight is no longer available",
    "details": {
      "suggestion": "Please search for alternative flights"
    },
    "trace_id": "xyz789uvw012"
  },
  "timestamp": "2024-10-08T10:30:00Z"
}
```

## Rate Limiting

### Limits by Endpoint Type
- **Authentication**: 5 requests per minute per IP
- **Chat**: 30 requests per minute per user
- **Search**: 60 requests per minute per user
- **Booking Management**: 20 requests per minute per user
- **Profile**: 10 requests per minute per user

### Rate Limit Headers
```
X-RateLimit-Limit: 30
X-RateLimit-Remaining: 29
X-RateLimit-Reset: 1633024800
X-RateLimit-Window: 60
```

## Security Considerations

### Request Validation
- Input sanitization for all user data
- Schema validation using Pydantic
- SQL injection prevention through ORM
- XSS protection for text content

### Authentication Security
- JWT token expiration (15 minutes for access, 7 days for refresh)
- Secure token storage recommendations
- CORS configuration for frontend domains
- HTTPS enforcement in production

### API Security Headers
```
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## Integration Patterns

### Frontend Integration
```typescript
// API Client Configuration
class ApiClient {
  private baseURL = process.env.NEXT_PUBLIC_API_URL;
  private accessToken?: string;

  async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': this.accessToken ? `Bearer ${this.accessToken}` : '',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new ApiClientError(error);
    }

    return response.json();
  }
}

// React Query Integration
const useChatMessage = () => {
  return useMutation({
    mutationFn: (data: ChatMessageRequest) => 
      apiClient.request<ChatMessageResponse>('/chat/message', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onError: (error) => {
      // Handle errors (show toast, etc.)
    },
  });
};
```

### WebSocket/SSE Integration
For real-time chat, consider implementing Server-Sent Events or WebSocket:

```typescript
// SSE for real-time chat updates
const useChatStream = (sessionId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const eventSource = new EventSource(
      `/api/v1/chat/stream?session_id=${sessionId}`
    );

    eventSource.onmessage = (event) => {
      const message: ChatMessage = JSON.parse(event.data);
      setMessages(prev => [...prev, message]);
    };

    return () => eventSource.close();
  }, [sessionId]);

  return messages;
};
```

This API design provides a comprehensive, secure, and scalable foundation for the customer support bot's communication layer between the Next.js frontend and Python backend.