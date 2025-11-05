// services/analyticsService.ts

interface SessionData {
    sessionId: string | null;
    branchId: string | null;
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
    utm_term: string | null;
    utm_content: string | null;
}

let sessionData: SessionData = {
    sessionId: null,
    branchId: null,
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_term: null,
    utm_content: null,
};

export const initAnalytics = (): void => {
    try {
        const params = new URLSearchParams(window.location.search);
        
        sessionData = {
            sessionId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            branchId: params.get('branchId') || '208', // Default to 208 if not present
            utm_source: params.get('utm_source'),
            utm_medium: params.get('utm_medium'),
            utm_campaign: params.get('utm_campaign'),
            utm_term: params.get('utm_term'),
            utm_content: params.get('utm_content'),
        };

        // Fire an initial event to signal a new session has started
        trackEvent('session_start', {});

    } catch (error) {
        console.error("Error initializing analytics:", error);
    }
};

export const trackEvent = (eventName: string, properties: Record<string, any> = {}): void => {
    if (!sessionData.sessionId) {
        console.warn("Analytics not initialized. Call initAnalytics() first.");
        return;
    }

    const eventData = {
        eventName,
        ...sessionData,
        ...properties,
        timestamp: new Date().toISOString(),
        url: window.location.href,
    };

    const analyticsWebhookUrl = 'https://n8n.detiai.space/webhook/analytics';

    // Using fetch as a "fire-and-forget" call for analytics.
    // We don't need to await the response or handle success/failure here
    // to avoid blocking any user interactions.
    fetch(analyticsWebhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
        // keepalive: true // useful for requests that might outlive the page
    }).catch(error => {
        // Log the error but don't disrupt the user experience.
        console.error('Analytics event failed to send:', error);
    });
};