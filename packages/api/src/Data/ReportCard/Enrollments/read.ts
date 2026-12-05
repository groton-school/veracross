import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.enrollments:read';

export type Enrollment =
  | ResponseData<operations, 'read_report_cards_enrollments'>
  | ResponseDataValuesExpanded<operations, 'read_report_cards_enrollments'>;

/** Read Report Cards: Enrollments */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_enrollments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_report_cards_enrollments'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_enrollments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_report_cards_enrollments'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_enrollments'>): Promise<Enrollment | undefined> {
  const { data: body, error } = await client().GET('/report_card/enrollments/{id}', {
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
  return expandValues<operations, 'read_report_cards_enrollments'>(data, value_lists);
}