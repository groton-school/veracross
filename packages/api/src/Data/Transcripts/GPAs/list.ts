import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transcripts.gpas:list';

export type GpACollection = ResponseData<operations, 'list_transcripts_gpas'>;
export type GpAExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transcripts_gpas'>;

/** List Transcripts: GPAs */
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_gpas'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<GpACollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_gpas'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<GpAExpandedCollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_gpas'>): Promise<GpACollection|GpAExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transcripts/{person_id}/gpas', {
      params: {
        path : { person_id,  },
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
        `Error list of GpA at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transcripts_gpas'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as GpACollection|GpAExpandedCollection;
}