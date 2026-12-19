import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'extended_care.registrations:list';

export type RegistrationCollection = ResponseData<operations, 'list_extended_care_registrations'>;
export type RegistrationExpandedCollection = ResponseDataValuesExpanded<operations, 'list_extended_care_registrations'>;

/** List Extended Care: Registrations */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_registrations'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RegistrationCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_registrations'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RegistrationExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_registrations'>): Promise<RegistrationCollection|RegistrationExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/extended_care/registrations', {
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
        `Error list of Registration at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_extended_care_registrations'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as RegistrationCollection|RegistrationExpandedCollection;
}