# ADR-0002: Defer Transactional Outbox and Message Broker

**Status:** Accepted

**Date:** 2027-01-01

## Context

The Enrollment module may need to publish domain events after creating or changing an enrollment.

A more reliable asynchronous messaging architecture could involve the Transactional Outbox pattern and a Message Broker such as RabbitMQ.

However, introducing these mechanisms now would add infrastructure and complexity before the application has demonstrated a real need for them.

## Decision

For the current implementation:

- Use in-process Domain Events.
- Do not introduce the Transactional Outbox pattern.
- Do not introduce RabbitMQ or another Message Broker.
- Keep the current event-handling mechanism simple.
- Document the reliability limitations of in-process event handling.

## Consequences

**Benefits:**
- Simpler implementation.
- Fewer infrastructure dependencies.
- Easier debugging and testing.
- Allows the Enrollment vertical slice to be completed without introducing unnecessary infrastructure.

**Trade-offs:**
- Event handling is not guaranteed to survive application crashes.
- External side effects, such as email delivery, may fail after the enrollment has been saved.
- Reliable retry and message delivery mechanisms are not provided.

## Revisit Conditions

Reconsider this decision when:
- Event delivery becomes business-critical.
- Multiple independent consumers need reliable event delivery.
- The system requires durable asynchronous processing.
- Lost notifications or failed event processing become unacceptable.