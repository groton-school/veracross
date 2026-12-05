import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'non-academics.courses:read';

export type Course =
  | ResponseData<operations, 'read_non_academics_courses'>
  | ResponseDataValuesExpanded<operations, 'read_non_academics_courses'>;

/** Read Non-Academics: Courses */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_non_academics_courses'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_non_academics_courses'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_non_academics_courses'>): Promise<Course | undefined> {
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