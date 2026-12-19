import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'non-academics.classes:read';

export type Class = ResponseData<operations, 'read_non_academics_classes'>;
export type ClassExpanded = ResponseDataValuesExpanded<operations, 'read_non_academics_classes'>;

/** Read Non-Academics: Classes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_classes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Class | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_classes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_classes'>): Promise<Class|ClassExpanded|undefined> {
  const { data: body, error } = await client().GET('/non-academics/classes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Class',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_non_academics_classes'>(data, value_lists);
}