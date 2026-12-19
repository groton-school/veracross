import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'news:read';

export type ReadNew = ResponseData<operations, 'read_news'>;
export type ReadNewExpanded = ResponseDataValuesExpanded<operations, 'read_news'>;

/** Read News */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_news'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadNew | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_news'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadNewExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_news'>): Promise<ReadNew|ReadNewExpanded|undefined> {
  const { data: body, error } = await client().GET('/news/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadNew',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_news'>(data, value_lists);
}