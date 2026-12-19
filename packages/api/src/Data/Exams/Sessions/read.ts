import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.sessions:read';

export type Session = ResponseData<operations, 'read_exams_sessions'>;
export type SessionExpanded = ResponseDataValuesExpanded<operations, 'read_exams_sessions'>;

/** Read Exams: Sessions */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_sessions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Session | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_sessions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<SessionExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_sessions'>): Promise<Session|SessionExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/sessions/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Session',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_sessions'>(data, value_lists);
}