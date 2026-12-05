import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.students.gpas:read';

export type GpA =
  | ResponseData<operations, 'read_report_cards_gpas'>
  | ResponseDataValuesExpanded<operations, 'read_report_cards_gpas'>;

/** Read Report Cards: GPAs */
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_gpas'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_report_cards_gpas'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_gpas'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_report_cards_gpas'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_gpas'>): Promise<GpA | undefined> {
  const { data: body, error } = await client().GET('/report_card/students/{person_id}/gpas/{id}', {
    params: { path: { person_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving GpA',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_gpas'>(data, value_lists);
}