import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'student_logistics_requests:read';

export type ReadStudentLogisticsRequest = ResponseData<operations, 'read_student_logistics_requests'>;
export type ReadStudentLogisticsRequestExpanded = ResponseDataValuesExpanded<operations, 'read_student_logistics_requests'>;

/** Read Student Logistics Requests */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_student_logistics_requests'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadStudentLogisticsRequest | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_student_logistics_requests'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadStudentLogisticsRequestExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_student_logistics_requests'>): Promise<ReadStudentLogisticsRequest|ReadStudentLogisticsRequestExpanded|undefined> {
  const { data: body, error } = await client().GET('/student_logistics_requests/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadStudentLogisticsRequest',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_student_logistics_requests'>(data, value_lists);
}