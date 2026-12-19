import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'household_vehicles:list';

export type ListHouseholdVehicleCollection = ResponseData<operations, 'list_household_vehicles'>;
export type ListHouseholdVehicleExpandedCollection = ResponseDataValuesExpanded<operations, 'list_household_vehicles'>;

/** List Household Vehicles */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_household_vehicles'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListHouseholdVehicleCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_household_vehicles'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListHouseholdVehicleExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_household_vehicles'>): Promise<ListHouseholdVehicleCollection|ListHouseholdVehicleExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/household_vehicles', {
      params: {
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
        `Error list of ListHouseholdVehicle at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_household_vehicles'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListHouseholdVehicleCollection|ListHouseholdVehicleExpandedCollection;
}