import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.relatives.relationships:list';

export type RelativeRelationshipCollection = ResponseData<operations, 'list_admission_relative_relationships'>;
export type RelativeRelationshipExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_relative_relationships'>;

/** List Admission: Relative Relationships */
export async function list({ 
  relative_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_relative_relationships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RelativeRelationshipCollection>;
export async function list({ 
  relative_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_relative_relationships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RelativeRelationshipExpandedCollection>;
export async function list({ 
  relative_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_relative_relationships'>): Promise<RelativeRelationshipCollection|RelativeRelationshipExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/relatives/{relative_id}/relationships', {
      params: {
        path : { relative_id,  },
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
        `Error list of RelativeRelationship at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_relative_relationships'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as RelativeRelationshipCollection|RelativeRelationshipExpandedCollection;
}