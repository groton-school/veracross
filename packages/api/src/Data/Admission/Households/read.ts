import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.households:read';

export type Household = ResponseData<operations, 'read_admission_households'>;
export type HouseholdExpanded = ResponseDataValuesExpanded<operations, 'read_admission_households'>;

/** Read Admission: Households */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_households'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Household | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_households'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<HouseholdExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_households'>): Promise<Household|HouseholdExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/households/{id}', {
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
  return expandValues<operations, 'read_admission_households'>(data, value_lists);
}