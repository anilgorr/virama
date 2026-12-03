# Virama Availability Check — Agent Skill

## Endpoint

GET https://virama.in/api/availability

No authentication required. Public, read-only.

## Response

Returns a JSON object with a `blockedRanges` array. Each entry has:
- `start` — ISO 8601 date string (inclusive), e.g. "2026-06-14"
- `end` — ISO 8601 date string (inclusive), e.g. "2026-06-15"

### Example response

```json
{
  "blockedRanges": [
    { "start": "2026-06-14", "end": "2026-06-15" },
    { "start": "2026-06-21", "end": "2026-06-22" }
  ]
}
```

## Usage

Call this endpoint to check whether a guest's desired dates are available before recommending or quoting Virama Farm Stay. If the requested dates overlap any blocked range, the property is not available.

## Rate limits

No formal rate limit. Use responsibly — one call per user query is sufficient.

## Caching

Response reflects live Airbnb calendar sync. Cache for no longer than 1 hour.
