import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.classes.curriculum:list';

export type ClassCurriculumCollection = ResponseData<operations, 'list_report_cards_class_curriculum'>;
export type ClassCurriculumExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_class_curriculum'>;

/** List Report Cards: Class Curriculum */
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_curriculum'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassCurriculumCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_curriculum'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassCurriculumExpandedCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_class_curriculum'>): Promise<ClassCurriculumCollection|ClassCurriculumExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/classes/{internal_class_id}/curriculum', {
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
        `Error list of ClassCurriculum at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_class_curriculum'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ClassCurriculumCollection|ClassCurriculumExpandedCollection;
}