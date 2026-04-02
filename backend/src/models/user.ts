export interface User {
    userId: string;
    deviceId: string;
    behavioralBiometrics: {
        typingPattern: string;
        mouseMovement: string;
        location: string;
    };
}