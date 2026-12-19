import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'non-academics.courses:list';

export type CourseCollection = ResponseData<operations, 'list_non_academics_courses'>;
export type CourseExpandedCollection = ResponseDataValuesExpanded<operations, 'list_non_academics_courses'>;

/** List Non-Academics: Courses */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_non_academics_courses'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<CourseCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_non_academics_courses'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CourseExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_non_academics_courses'>): Promise<CourseCollection|CourseExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/non-academics/courses', {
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
        `Error list of Course at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_non_academics_courses'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as CourseCollection|CourseExpandedCollection;
}