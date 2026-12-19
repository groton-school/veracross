import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'person_photos:list';

export type ListPersonPhotoCollection = ResponseData<operations, 'list_person_photo'>;
export type ListPersonPhotoExpandedCollection = ResponseDataValuesExpanded<operations, 'list_person_photo'>;

/** List Person Photo */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_photo'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListPersonPhotoCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_photo'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListPersonPhotoExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_person_photo'>): Promise<ListPersonPhotoCollection|ListPersonPhotoExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/person_photos', {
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
        `Error list of ListPersonPhoto at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_person_photo'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListPersonPhotoCollection|ListPersonPhotoExpandedCollection;
}