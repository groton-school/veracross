import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'non-academics.courses:read';

export type Course = ResponseData<operations, 'read_non_academics_courses'>;
export type CourseExpanded = ResponseDataValuesExpanded<operations, 'read_non_academics_courses'>;

/** Read Non-Academics: Courses */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Course | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CourseExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'>): Promise<Course|CourseExpanded|undefined> {
  const { data: body, error } = await client().GET('/non-academics/courses/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Course',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_non_academics_courses'>(data, value_lists);
}