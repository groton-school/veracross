import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'alumni.demographics:list';

export type DemographicCollection = ResponseData<operations, 'list_alumni_demographics'>;
export type DemographicExpandedCollection = ResponseDataValuesExpanded<operations, 'list_alumni_demographics'>;

/** List Alumni: Demographics */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_alumni_demographics'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DemographicCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_alumni_demographics'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DemographicExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_alumni_demographics'>): Promise<DemographicCollection|DemographicExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/alumni/demographics', {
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
        `Error list of Demographic at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_alumni_demographics'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as DemographicCollection|DemographicExpandedCollection;
}