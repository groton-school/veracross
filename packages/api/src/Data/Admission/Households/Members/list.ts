import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.households.members:list';

export type HouseholdMemberCollection = ResponseData<operations, 'list_admission_household_members'>;
export type HouseholdMemberExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_household_members'>;

/** List Admission: Household Members */
export async function list({ 
  household_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_household_members'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<HouseholdMemberCollection>;
export async function list({ 
  household_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_household_members'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<HouseholdMemberExpandedCollection>;
export async function list({ 
  household_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_household_members'>): Promise<HouseholdMemberCollection|HouseholdMemberExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/households/{household_id}/members', {
      params: {
        path : { household_id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of HouseholdMember at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_household_members'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as HouseholdMemberCollection|HouseholdMemberExpandedCollection;
}