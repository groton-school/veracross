import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'directory.preferences.household:read';

export type Household =
  | ResponseData<operations, 'read_directory_preferences_household'>
  | ResponseDataValuesExpanded<operations, 'read_directory_preferences_household'>;

/** Read Directory Preferences: Household */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_directory_preferences_household'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_directory_preferences_household'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'>): Promise<Household | undefined> {
  const { data: body, error } = await client().GET('/directory/preferences/household/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Household',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_directory_preferences_household'>(data, value_lists);
}