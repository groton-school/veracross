import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'person_ethnicities:list';

export type ListPersonEthnicityCollection = ResponseData<operations, 'list_person_ethnicities'>;
export type ListPersonEthnicityExpandedCollection = ResponseDataValuesExpanded<operations, 'list_person_ethnicities'>;

/** List Person Ethnicities */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_ethnicities'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListPersonEthnicityCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_ethnicities'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListPersonEthnicityExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_ethnicities'>): Promise<ListPersonEthnicityCollection|ListPersonEthnicityExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/person_ethnicities', {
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
        `Error list of ListPersonEthnicity at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_person_ethnicities'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListPersonEthnicityCollection|ListPersonEthnicityExpandedCollection;
}