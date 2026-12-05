import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.permissions:read';

export type ClassesPermission =
  | ResponseData<operations, 'read_academics_classes_permissions'>
  | ResponseDataValuesExpanded<operations, 'read_academics_classes_permissions'>;

/** Read Academics: Classes - Permissions */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_classes_permissions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_classes_permissions'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_classes_permissions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_classes_permissions'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_classes_permissions'>): Promise<ClassesPermission | undefined> {
  const { data: body, error } = await client().GET('/academics/permissions/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassesPermission',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_classes_permissions'>(data, value_lists);
}