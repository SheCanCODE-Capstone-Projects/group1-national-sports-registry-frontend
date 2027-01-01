# Shared API Service

This folder contains the shared frontend API integration structure.

All frontend feature modules should use the shared API client instead of
creating separate HTTP request helpers.

## Files

- `client.ts` - Shared HTTP request function and API error class.
- `types.ts` - Generic API request and error types.
- `endpoints.ts` - Central location for backend-approved endpoint paths.

## Configuration

The backend API base URL will be provided by the backend team.

Configure it in the frontend environment file:

NEXT_PUBLIC_API_BASE_URL=<backend-approved-base-url>

Do not commit private credentials, access tokens or secrets.

Do not guess the backend URL.

## Making requests

Import the shared client:

    import { apiRequest } from "@/services/api/client";

Use it with endpoint paths approved in the OpenAPI contract:

    const result = await apiRequest<ExpectedResponse>(
      approvedEndpointPath
    );

For requests with a body:

    const result = await apiRequest<ExpectedResponse>(
      approvedEndpointPath,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      }
    );

The request and response types must match the agreed backend contract.

## Error handling

The shared client exports ApiError:

    import { ApiError } from "@/services/api/client";

    try {
      const result = await apiRequest<ExpectedResponse>(
        approvedEndpointPath
      );
    } catch (error) {
      if (error instanceof ApiError) {
        console.error(error.status, error.message);
      } else {
        console.error("Unexpected request error:", error);
      }
    }

## Important integration rules

1. Do not invent endpoint paths.
2. Do not invent authentication or authorization rules.
3. Do not create duplicate API clients inside feature modules.
4. Use backend-approved request and response types.
5. Keep sensitive information and credentials out of public environment variables.
6. Follow the agreed role, club and federation access restrictions.
7. Registry requests use `no-store` by default to avoid stale data.
8. Confirm CORS and authentication requirements with the backend team
   before connecting the frontend to the live API.

## Pending backend agreement

The following will be added after the backend team provides the OpenAPI contract:

- Actual API base URL.
- Approved endpoint paths and HTTP methods.
- Request and response data models.
- Authentication and token handling.
- Pagination and filtering conventions.
- Standard validation and error response formats.
