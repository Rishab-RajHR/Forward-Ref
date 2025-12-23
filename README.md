forwardRef is a React API used to pass a ref from a parent component to a child component.

It is mainly required when a parent needs direct access to a DOM element inside a child component.

Functional components do not receive ref by default; forwardRef enables this behavior.

It improves component reusability while still allowing DOM manipulation.

Common use cases include focusing inputs, triggering animations, or measuring element size.

It wraps a functional component and provides props and ref as arguments.

Helps maintain clean separation between UI logic and DOM access.

Often used with useImperativeHandle for controlled ref exposure.
