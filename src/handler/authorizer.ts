import type {
    APIGatewayTokenAuthorizerHandler,
    APIGatewayAuthorizerResult
} from "aws-lambda"

import { verifyAccessToken } from "../lib/jwt";

type GeneratePolicy = (
    principalId: string,
    effect: "Allow" | "Deny",
    resource: string,
    context?: Record<string, string>
) => APIGatewayAuthorizerResult

const generatePolicy: GeneratePolicy = (
    principalId,
    effect,
    resource,
    context
) => {
    return {
        principalId,
        policyDocument: {
            Version: "2012-10-17",
            Statement: [
                {
                    Action: "execute-api:Invoke",
                    Effect: effect,
                    Resource: resource
                }
            ]
        },
        context
    }
}

export const authorizer: APIGatewayTokenAuthorizerHandler = async (event) => {
    console.log("EVENT:", JSON.stringify(event));

    const token = event.authorizationToken?.replace(/^Bearer\s+/i, "");
    console.log("TOKEN:", token);

    if (!token) {
        throw new Error("Unauthorized");
    }

    try {
        const payload = verifyAccessToken(token);
        console.log("PAYLOAD:", payload);

        return generatePolicy(payload.userId, "Allow", event.methodArn, {
            userId: String(payload.userId),
            role: String(payload.role)
        });

    } catch (error) {
        console.error("VERIFY ERROR:", error);
        throw new Error("Unauthorized");
    }
};