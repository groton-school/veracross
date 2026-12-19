import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.rubric_categories:list';

export type RubricCategoryCollection = ResponseData<operations, 'list_academics_rubric_categories'>;
export type RubricCategoryExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_rubric_categories'>;

/** List Academics: Rubric Categories */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubric_categories'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricCategoryCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubric_categories'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricCategoryExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubric_categories'>): Promise<RubricCategoryCollection|RubricCategoryExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/rubric_categories', {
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
        `Error list of RubricCategory at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_rubric_categories'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as RubricCategoryCollection|RubricCategoryExpandedCollection;
}