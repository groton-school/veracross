import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'directory.preferences.people:read';

export type Person =
  | ResponseData<operations, 'read_directory_preferences_person'>
  | ResponseDataValuesExpanded<operations, 'read_directory_preferences_person'>;

/** Read Directory Preferences: Person */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_person'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_directory_preferences_person'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_person'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_directory_preferences_person'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_person'>): Promise<Person | undefined> {
  const { data: body, error } = await client().GET('/directory/preferences/people/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Person',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_directory_preferences_person'>(data, value_lists);
}