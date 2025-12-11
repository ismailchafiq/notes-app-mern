# TODO: Fix 401 Unauthorized Error in Note Saving

## Completed Tasks
- [x] Analyze the error: 401 Unauthorized when saving notes due to missing Authorization header in requests.
- [x] Modify `frontend/notes-app/src/utils/axiosInstance.js` to add request interceptor that attaches Bearer token from localStorage.
- [x] Fix backend `/add-note` route to use "tags" instead of "tag" in request body.
- [x] Fix backend `/edit-note` route to use "tags" instead of "tag" in request body.

## Remaining Tasks
- [ ] Test the fix by logging in and attempting to add/edit notes to ensure 401 error is resolved.
