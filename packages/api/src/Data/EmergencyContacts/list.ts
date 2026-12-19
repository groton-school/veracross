import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'emergency_contacts:list';

export type ListEmergencyContactCollection = ResponseData<operations, 'list_emergency_contacts'>;
export type ListEmergencyContactExpandedCollection = ResponseDataValuesExpanded<operations, 'list_emergency_contacts'>;

/** List Emergency Contacts */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_emergency_contacts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListEmergencyContactCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_emergency_contacts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListEmergencyContactExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_emergency_contacts'>): Promise<ListEmergencyContactCollection|ListEmergencyContactExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/emergency_contacts', {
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
        `Error list of ListEmergencyContact at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_emergency_contacts'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListEmergencyContactCollection|ListEmergencyContactExpandedCollection;
}