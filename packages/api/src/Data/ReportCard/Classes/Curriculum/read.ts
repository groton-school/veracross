import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.classes.curriculum:read';

export type ClassCurriculum =
  | ResponseData<operations, 'read_report_cards_class_curriculum'>
  | ResponseDataValuesExpanded<operations, 'read_report_cards_class_curriculum'>;

/** Read Report Cards: Class Curriculum */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_curriculum'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_report_cards_class_curriculum'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_curriculum'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_report_cards_class_curriculum'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_curriculum'>): Promise<ClassCurriculum | undefined> {
  const { data: body, error } = await client().GET('/report_card/classes/{internal_class_id}/curriculum/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassCurriculum',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_class_curriculum'>(data, value_lists);
}