import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda"

export async function ping(event: APIGatewayProxyResult): Promise <APIGatewayProxyResult>{
    console.log("Evento desde Api Gateway", event);
    console.log("Hola desde la lambda Ping");

    return {
        statusCode: 200,
        headers: {"content-type": "application/json"},
        body: JSON.stringify({
            success: true,
            message: "hola desde lambda PING"
        })
    }
}