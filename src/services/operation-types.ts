import type { operations } from '../generated/pure'

import type { OperationId } from './service-config'

type ContentValue<T> = T extends { content: infer Content }
    ? Content[keyof Content]
    : never

type SuccessStatus = 200 | 201 | 202 | 204
type SuccessStatusKey = SuccessStatus | `${SuccessStatus}`

export type OperationBody<Id extends OperationId> = operations[Id] extends {
    requestBody: infer RequestBody
}
    ? ContentValue<NonNullable<RequestBody>>
    : operations[Id] extends {
          requestBody?: infer RequestBody
      }
      ? ContentValue<NonNullable<RequestBody>>
      : never

export type OperationPathParams<Id extends OperationId> = operations[Id] extends {
    parameters: { path: infer PathParams }
}
    ? PathParams
    : Record<never, never>

export type OperationQuery<Id extends OperationId> = operations[Id] extends {
    parameters: { query?: infer Query }
}
    ? NonNullable<Query>
    : Record<never, never>

type SuccessResponseKey<Responses> = Extract<keyof Responses, SuccessStatusKey>

type ResponseContent<Response> = ContentValue<Response> extends never
    ? void
    : ContentValue<Response>

export type OperationResponse<Id extends OperationId> = operations[Id] extends {
    responses: infer Responses
}
    ? [SuccessResponseKey<Responses>] extends [never]
        ? Responses extends { default: infer DefaultResponse }
            ? ResponseContent<DefaultResponse>
            : void
        : ResponseContent<Responses[SuccessResponseKey<Responses>]>
    : void
