import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_enrollment_history:read';

export type ReadPersonEnrollmentHistory = ResponseData<operations, 'read_person_enrollment_history'>;
export type ReadPersonEnrollmentHistoryExpanded = ResponseDataValuesExpanded<operations, 'read_person_enrollment_history'>;

/** Read Person Enrollment History */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_enrollment_history'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonEnrollmentHistory | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_enrollment_history'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonEnrollmentHistoryExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_enrollment_history'>): Promise<ReadPersonEnrollmentHistory|ReadPersonEnrollmentHistoryExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_enrollment_history/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonEnrollmentHistory',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_enrollment_history'>(data, value_lists);
}