export type JwtRequestUser = {
    id: string;
    role: string;
    email?: string;
};
export type RequestWithUser = {
    user?: JwtRequestUser;
};
