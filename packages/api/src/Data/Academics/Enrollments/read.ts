import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.enrollments:read';

export type Enrollment = ResponseData<operations, 'read_academics_enrollments'>;
export type EnrollmentExpanded = ResponseDataValuesExpanded<operations, 'read_academics_enrollments'>;

/** Read Academics: Enrollments */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_enrollments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Enrollment | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_enrollments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<EnrollmentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_enrollments'>): Promise<Enrollment|EnrollmentExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/enrollments/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Enrollment',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_enrollments'>(data, value_lists);
}