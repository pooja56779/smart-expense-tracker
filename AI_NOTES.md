# AI Notes

This project was developed using AI as an engineering assistant alongside manual implementation and validation.

Rather than accepting generated code directly, every AI-assisted change was reviewed, integrated, tested, and adjusted before being committed.

---

# 1. AI-assisted Work

AI was primarily used for:

- project structure planning
- npm workspace configuration
- frontend theme refinement
- component organization
- documentation drafting
- debugging support
- test configuration updates
- code review suggestions

AI also helped identify cleaner approaches for project organization and developer experience.

---

# 2. Manually Implemented and Integrated

The following work was completed manually:

- expense management logic
- category management
- filtering functionality
- search implementation
- analytics integration
- dashboard layout adjustments
- API integration between frontend and backend
- repository restructuring
- dependency management
- debugging runtime issues
- refining UI spacing, responsiveness, and visual consistency

Several AI-generated suggestions were modified during implementation to better fit the project architecture.

---

# 3. Validation Performed

Every AI-assisted change was verified before being accepted.

## Dependency Installation

Executed

```bash
npm install
```

Verified that all workspace dependencies install successfully from the repository root.

---

## Development

Executed

```bash
npm run dev
```

Verified:

- backend starts successfully
- frontend starts successfully
- API communication works correctly
- dashboard loads without runtime errors
- expense operations function correctly

Backend

```
http://localhost:3000
```

Frontend

```
http://localhost:4173
```

---

## Testing

Executed

```bash
npm test
```

Confirmed:

- backend e2e tests execute successfully
- relocated tests resolve workspace configuration correctly
- no failing test cases remain

---

## Manual Functional Testing

Verified:

- Add Expense
- View Expenses
- Delete Expense
- Search Expenses
- Category Filtering
- Date Range Filtering
- Dashboard statistics
- Analytics updates
- Category summaries
- Recent activity updates
- Responsive UI behavior

---

# 4. AI Suggestions That Were Not Adopted

Several AI recommendations were intentionally rejected after evaluation.

### Database Integration

A database was suggested but intentionally omitted because the assignment allows lightweight storage and avoiding a database keeps setup simpler for reviewers.

---

### Additional Utility Libraries

Extra helper libraries were suggested for formatting and state management.

These were not added to avoid unnecessary dependencies and keep the project lightweight.

---

### Custom Development Scripts

AI suggested additional shell scripts for starting services.

These were replaced with npm workspaces and concurrently to provide a simpler and more portable development workflow.

---

### Theme Toggle

A manual theme switcher was considered but not implemented.

Instead, the application automatically follows the user's system light/dark preference, reducing UI complexity while maintaining accessibility.

---

# 5. Development Workflow

AI accelerated repetitive tasks such as scaffolding, documentation, debugging, and configuration.

Every generated solution followed the same review process:

1. Understand the proposed implementation.
2. Adapt it to the existing architecture.
3. Review the generated code.
4. Run the application.
5. Execute automated tests.
6. Perform manual verification.
7. Refactor where necessary.

The final repository represents manually reviewed and validated work rather than unverified AI-generated output.