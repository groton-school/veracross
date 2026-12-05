import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'athletics.sports:read';

export type Sport =
  | ResponseData<operations, 'read_athletics_sports'>
  | ResponseDataValuesExpanded<operations, 'read_athletics_sports'>;

/** Read Athletics: Sports */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_sports'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_athletics_sports'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_sports'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_athletics_sports'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_sports'>): Promise<Sport | undefined> {
  const { data: body, error } = await client().GET('/athletics/sports/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Sport',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_athletics_sports'>(data, value_lists);
}