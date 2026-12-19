import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'directory.preferences.household:read';

export type Household = ResponseData<operations, 'read_directory_preferences_household'>;
export type HouseholdExpanded = ResponseDataValuesExpanded<operations, 'read_directory_preferences_household'>;

/** Read Directory Preferences: Household */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Household | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<HouseholdExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_directory_preferences_household'>): Promise<Household|HouseholdExpanded|undefined> {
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