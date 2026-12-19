import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.classes.teachers:list';

export type ClassTeacherCollection = ResponseData<operations, 'list_report_cards_class_teachers'>;
export type ClassTeacherExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_class_teachers'>;

/** List Report Cards: Class Teachers */
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_teachers'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassTeacherCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_teachers'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassTeacherExpandedCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_teachers'>): Promise<ClassTeacherCollection|ClassTeacherExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/classes/{internal_class_id}/teachers', {
      params: {
        path : { internal_class_id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of ClassTeacher at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_class_teachers'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ClassTeacherCollection|ClassTeacherExpandedCollection;
}