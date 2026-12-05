import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.students.academic_classifications:read';

export type AcademicClassification =
  | ResponseData<operations, 'read_report_cards_academic_classifications'>
  | ResponseDataValuesExpanded<operations, 'read_report_cards_academic_classifications'>;

/** Read Report Cards: Academic Classifications */
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_report_cards_academic_classifications'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_report_cards_academic_classifications'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'>): Promise<AcademicClassification | undefined> {
  const { data: body, error } = await client().GET('/report_card/students/{person_id}/academic_classifications/{id}', {
    params: { path: { person_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AcademicClassification',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_academic_classifications'>(data, value_lists);
}