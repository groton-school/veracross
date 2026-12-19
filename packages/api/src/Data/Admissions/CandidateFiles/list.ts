import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admissions.candidate_files:list';

export type CandidateFileCollection = ResponseData<operations, 'list_admission_candidate_files'>;
export type CandidateFileExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_candidate_files'>;

/** List Admission: Candidate Files */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_candidate_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<CandidateFileCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_candidate_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CandidateFileExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_candidate_files'>): Promise<CandidateFileCollection|CandidateFileExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admissions/candidate_files', {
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
        `Error list of CandidateFile at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_candidate_files'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as CandidateFileCollection|CandidateFileExpandedCollection;
}