import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.students.gpas:read';

export type GpA = ResponseData<operations, 'read_report_cards_gpas'>;

/** Read Report Cards: GPAs */
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_gpas'>): Promise<GpA> {
  const {data,error} = await client().GET('/report_card/students/{person_id}/gpas/{id}', {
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
  return data.data;
}