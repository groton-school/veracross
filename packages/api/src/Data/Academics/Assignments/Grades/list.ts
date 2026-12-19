import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.assignments.grades:list';

export type AssignmentGradeCollection = ResponseData<operations, 'list_academics_assignment_grades'>;
export type AssignmentGradeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_assignment_grades'>;

/** List Academics: Assignment Grades */
export async function list({ 
  assignment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_assignment_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AssignmentGradeCollection>;
export async function list({ 
  assignment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_assignment_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AssignmentGradeExpandedCollection>;
export async function list({ 
  assignment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_assignment_grades'>): Promise<AssignmentGradeCollection|AssignmentGradeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/assignments/{assignment_id}/grades', {
      params: {
        path : { assignment_id,  },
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
        `Error list of AssignmentGrade at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_assignment_grades'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as AssignmentGradeCollection|AssignmentGradeExpandedCollection;
}