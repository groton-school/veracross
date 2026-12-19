import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.applications:list';

export type ApplicationCollection = ResponseData<operations, 'list_admission_applications'>;
export type ApplicationExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_applications'>;

/** List Admission: Applications */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicationCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicationExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applications'>): Promise<ApplicationCollection|ApplicationExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/applications', {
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
        `Error list of Application at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_applications'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ApplicationCollection|ApplicationExpandedCollection;
}