import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transcripts.student_info:list';

export type StudentInformationCollection = ResponseData<operations, 'list_transcripts_student_information'>;
export type StudentInformationExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transcripts_student_information'>;

/** List Transcripts: Student Information */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_student_information'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<StudentInformationCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_student_information'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<StudentInformationExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_student_information'>): Promise<StudentInformationCollection|StudentInformationExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transcripts/student_info', {
      params: {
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
        `Error list of StudentInformation at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transcripts_student_information'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as StudentInformationCollection|StudentInformationExpandedCollection;
}