
export interface AuthResource {
    accessToken: string;
    user: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
    };
}
// You can replace `any` with a specific User type if defined }

export const authResources = (
    user: any,
    accessToken: string
): AuthResource => {
    const {
        id,
        first_name,
        last_name,
        email,
        // exclude: password, refresh_token, etc.
    } = user;

    return {
        accessToken,
        user: {
            id,
            first_name,
            last_name,
            email
        },
    };
};
