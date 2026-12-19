import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'report_card.classes.teachers:read';

export type ClassTeacher = ResponseData<operations, 'read_report_cards_class_teachers'>;
export type ClassTeacherExpanded = ResponseDataValuesExpanded<operations, 'read_report_cards_class_teachers'>;

/** Read Report Cards: Class Teachers */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_teachers'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassTeacher | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_teachers'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassTeacherExpanded | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_class_teachers'>): Promise<ClassTeacher|ClassTeacherExpanded|undefined> {
  const { data: body, error } = await client().GET('/report_card/classes/{internal_class_id}/teachers/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassTeacher',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_class_teachers'>(data, value_lists);
}