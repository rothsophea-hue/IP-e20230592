1. Idempotency of DELETE:
Yes, DELETE is still idempotent. Idempotency means making multiple identical requests leaves the server in the same end state as making a single request—whether you call DELETE /events/2 once or twice, event 2 does not exist afterward. The HTTP status code can differ (204 vs 404) because idempotency describes the effect on server state, not the response code.
2. CORS Blocking vs. curl:
The web browser blocks the response when CORS headers are missing, not the NestJS server. Browsers enforce the Same-Origin Policy to protect users from malicious websites making unauthorized cross-origin requests. curl is a command-line HTTP client rather than a browser, so it does not enforce browser security policies and displays the raw response directly.
3. Dependency Injection (EventsService):
NestJS's Dependency Injection (DI) container creates EventsService automatically when the application bootstraps and initializes EventsModule. By default, NestJS providers are singletons, so only one shared instance of EventsService is created for the entire application and injected into EventsController (and BookingsService).
4. Rejecting "booked": 50:
The line forbidNonWhitelisted: true inside the global ValidationPipe in src/setup.ts refuses the request with a 400 Bad Request error. Without forbidNonWhitelisted: true (assuming whitelist: true is still enabled), NestJS would silently strip "booked": 50 from the payload and create the event with booked: 0.
5. Why Seat Rules Live in BookingsService:
Keeping the rule in BookingsService ensures business logic is enforced in one single place regardless of whether a request comes from the Vue app, curl, or another client. Frontend validation can be bypassed easily, and putting rules in the service rather than BookingsController keeps controllers thin and allows the logic to be reused and unit-tested directly without HTTP overhead.
