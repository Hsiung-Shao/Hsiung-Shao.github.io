## Scope first

This post is distilled from a client project. To protect the client, I won't mention the brand, tables, fields, actual operational processes or which external services were used. I only cover practices that carry over to other projects.

If you're building a React data system with lots of forms and complex permissions, the points below may be useful.

## Don't keep types only in the frontend

If form fields, runtime validation and data access are each maintained separately, they easily drift apart once there are more features. In this case I used TypeScript plus schema validation to make the boundaries clear, so bad input gets blocked before it reaches the data layer.

## Permissions belong in the data layer

Hiding a button in the frontend only makes the interface look nicer. It can't actually stop operations that shouldn't happen. So whether data can be accessed is decided by the backend data layer, and the frontend then decides which buttons to show based on the permissions the user has. Each side handles its own part, and the responsibilities are clearer.

## When state is complex, write it out clearly

If a single record has several kinds of state at once, using just a few true/false flags quickly produces combinations that don't make sense. I wrote the acceptable state transitions as explicit rules, so the UI, validation and reports have a consistent understanding when they look at the same record.
