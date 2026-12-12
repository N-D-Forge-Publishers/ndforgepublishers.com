# Implement a Global Loading State and Skeleton Loading System

Act as a senior frontend engineer and UI/UX specialist. Implement a comprehensive, consistent loading-state system throughout the entire application.

The goal is to make the application feel fast, responsive, polished, and professional, following the loading experience used by Facebook, LinkedIn, and modern enterprise SaaS applications.

Do not just implement loading indicators on a few pages. Audit the entire application and ensure that every relevant asynchronous operation has appropriate visual feedback.

## 1. Button Loading States

Implement reusable loading states for all buttons that trigger asynchronous operations.

Examples:
- Login and registration.
- Form submissions.
- Save and update operations.
- Delete and archive operations.
- Create, edit, and publish actions.
- Search and filtering.
- Upload and download operations.
- Payment and checkout operations.
- Import and export operations.
- Any other API-dependent action.

Requirements:
- Display a small animated spinner inside the button while the operation is running.
- Keep the button text visible where possible, changing it to an appropriate action label when necessary (e.g., "Saving...", "Deleting...", "Signing in...").
- Disable the button while the operation is processing to prevent duplicate submissions.
- Prevent multiple requests from accidental repeated clicks.
- Maintain the button's original dimensions to prevent layout shifts.
- Support primary, secondary, outline, ghost, icon-only, and destructive button variants.
- For icon-only buttons, replace the icon with a spinner.
- Restore the original button state when the operation completes or fails.
- Ensure loading states are accessible to screen readers.

## 2. Facebook-Style Skeleton Loading Screens

Implement skeleton loaders for page-level and component-level loading states.

The skeletons should resemble the actual content being loaded rather than displaying generic full-page spinners.

Visual requirements:
- Use subtle animated shimmer or pulse effects.
- Use neutral grey tones that fit the application's existing theme.
- Support both light and dark modes.
- Use rounded rectangles and circles to represent text, avatars, images, cards, tables, and other UI elements.
- Keep skeleton dimensions close to the actual content dimensions to avoid layout shifts.
- Use smooth animations without excessive visual movement.
- Respect the user's reduced-motion accessibility preference.

Create reusable skeleton components such as:
- SkeletonText
- SkeletonAvatar
- SkeletonButton
- SkeletonCard
- SkeletonImage
- SkeletonTable
- SkeletonList
- SkeletonForm
- SkeletonPage

## 3. Page-Level Loading States

Audit every page and implement a skeleton layout that closely resembles its actual interface.

Examples:

**Dashboard**
- Skeleton sidebar if necessary.
- Skeleton page heading.
- Skeleton metric/statistic cards.
- Skeleton charts.
- Skeleton recent activity list.
- Skeleton tables.

**Data Listing Pages**
- Skeleton page title and toolbar.
- Skeleton search and filter controls.
- Skeleton table headers and rows.
- Skeleton pagination.
- Skeleton action buttons.

**Profile and Details Pages**
- Skeleton profile avatar.
- Skeleton name and description.
- Skeleton information cards.
- Skeleton activity and history sections.

**Forms**
- Skeleton form headings.
- Skeleton labels and input fields.
- Skeleton dropdowns and buttons.

**Blog or Content Pages**
- Skeleton cover image.
- Skeleton title and metadata.
- Skeleton paragraphs and content sections.

Do not display a blank page while data is being fetched.

## 4. Component-Level Loading States

Implement loading states independently for components that fetch their own data.

Examples:
- Dashboard widgets.
- Statistics cards.
- Charts and graphs.
- Tables.
- Dropdown options.
- Search suggestions.
- Notifications.
- Activity feeds.
- User profile information.
- Sidebar navigation data.

A component should display its own skeleton while loading without unnecessarily blocking the entire page.

## 5. Action-Level Feedback

For actions that do not involve buttons, provide appropriate feedback.

Examples:
- Inline spinner when loading additional data.
- Loading overlay for complex operations that temporarily block interaction.
- Progress indicators for file uploads and downloads.
- Progress bars for long-running imports and exports.
- Skeleton placeholders for infinite scrolling.
- Subtle loading indicators when switching tabs.
- Optimistic UI updates where appropriate.

For long-running operations, display meaningful progress or status messages rather than leaving users wondering whether anything is happening.

## 6. Global Loading Architecture

Create a reusable and maintainable loading system.

Requirements:
- Establish shared loading components and design tokens.
- Use a consistent spinner component.
- Use a consistent skeleton animation.
- Provide reusable loading-state patterns for buttons, forms, pages, and individual components.
- Integrate with the application's existing API services, HTTP interceptors, state management, and component architecture where appropriate.
- Avoid duplicating loading logic.
- Ensure concurrent requests are handled correctly.
- Avoid showing global loading overlays for every background API request.
- Do not introduce unnecessary dependencies.

Use the existing framework and architectural conventions already present in the project.

## 7. UX and Performance Rules

Follow these principles:

1. Never leave a user wondering whether an action was triggered.
2. Never allow duplicate submissions while an operation is processing.
3. Prefer skeletons over full-screen spinners when the content structure is known.
4. Use inline spinners for individual actions.
5. Use skeletons for initial page and component loading.
6. Use progress bars for operations with measurable progress.
7. Keep existing content visible during background refreshes where appropriate.
8. Avoid unnecessary skeleton flashing for extremely fast requests.
9. Maintain the same layout before, during, and after loading.
10. Never use loading indicators unnecessarily for synchronous interactions.

Implement a sensible minimum display duration or delayed skeleton appearance where appropriate to avoid flickering on fast requests.

## 8. Error and Empty States

Loading states must transition correctly into:
- Successful content.
- Error states with retry options.
- Empty states when no data exists.

Never leave a component stuck in a loading state after an API error.

Ensure loading states are reset in finally blocks or equivalent lifecycle handling.

## 9. Accessibility

- Use appropriate aria-busy and aria-live attributes.
- Ensure loading indicators have accessible labels.
- Maintain keyboard accessibility.
- Respect prefers-reduced-motion.
- Do not communicate loading status through animation or color alone.

## 10. Implementation and Testing

Before implementation:

1. Inspect the complete frontend architecture.
2. Identify all pages, shared components, forms, buttons, API calls, and asynchronous operations.
3. Identify existing loading implementations and reusable components.
4. Identify inconsistencies and missing loading states.

Then implement the system across the entire application.

After implementation:

- Test every major page.
- Test form submissions.
- Test successful and failed API requests.
- Test multiple simultaneous requests.
- Test slow network conditions.
- Test mobile and desktop layouts.
- Test light and dark themes.
- Test reduced-motion settings.
- Verify that no loading state becomes permanently stuck.
- Verify that existing application functionality is preserved.

## Final Quality Standard

The final experience should feel like a polished production-grade SaaS application.

Use Facebook-style skeleton screens for content loading, subtle animated spinners for button actions, and appropriate progress indicators for longer operations.

The loading experience must be consistent throughout the application, not implemented as isolated visual patches.

**Important:** Do not redesign the existing application or change its branding, colors, layouts, or business logic. Integrate the loading system into the existing design system. Reuse existing components wherever possible.

Complete the implementation rather than just providing recommendations or sample code.
