type TokenRange = { startIndex: number; endIndex: number };

type ApiMember = {
    name: string;
    docComment: string;
    excerptTokens: { text: string }[];
    parameters?: {
        parameterName: string;
        isOptional: boolean;
        parameterTypeTokenRange: TokenRange;
    }[];
    returnTypeTokenRange?: TokenRange;
};

declare module '@enterwell/*/api' {
    const api: { members: { kind: string; members: ApiMember[] }[] };
    export default api;
}

declare module '@enterwell/*/package' {
    const metadata: {
        name: string;
        version: string;
        peerDependencies: Record<string, string>;
    };
    export default metadata;
}
