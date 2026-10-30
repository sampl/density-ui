# Tracer bullet

Use a tracer bullet to prove the Density integration before a broader conversion.

1. Choose the first component to convert with the user. Suggest a button when there is no stronger candidate.
2. Import the Density primitive and render it in the application. For example: `import { Button } from "density-ui/react"`.
3. Verify the component in the browser, including the interaction it represents.
4. Report a clear success or failure result and identify the next issue if verification fails.
5. Ask the user to make a commit. This lets the existing CI/CD build, if any, validate the integration and confirms the app can be deployed to production.

Do not create the commit or deploy without the user's explicit authorization.
