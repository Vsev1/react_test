export const AUTH_CHANGED_EVENT = "authChanged";

export function dispatchAuthChanged() {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

