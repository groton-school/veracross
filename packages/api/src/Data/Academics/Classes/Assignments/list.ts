import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.classes.assignments:list';

export type ClassAssignmentCollection = ResponseData<operations, 'list_academics_class_assignments'>;
export type ClassAssignmentExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_class_assignments'>;

/** List Academics: Class Assignments */
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_class_assignments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassAssignmentCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_class_assignments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassAssignmentExpandedCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_class_assignments'>): Promise<ClassAssignmentCollection|ClassAssignmentExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/classes/{internal_class_id}/assignments', {
      params: {
        path : { internal_class_id,  },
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
        `Error list of ClassAssignment at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_class_assignments'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ClassAssignmentCollection|ClassAssignmentExpandedCollection;
}