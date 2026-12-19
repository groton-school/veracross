import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'courses:read';

export type ReadCourse = ResponseData<operations, 'read_courses'>;
export type ReadCourseExpanded = ResponseDataValuesExpanded<operations, 'read_courses'>;

/** Read Courses */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_courses'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadCourse | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_courses'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadCourseExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_courses'>): Promise<ReadCourse|ReadCourseExpanded|undefined> {
  const { data: body, error } = await client().GET('/courses/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadCourse',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_courses'>(data, value_lists);
}